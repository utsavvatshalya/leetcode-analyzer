import httpx
from typing import Optional
from app.core.config import settings

LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql"

HEADERS = {
    "Content-Type": "application/json",
    "Referer": "https://leetcode.com",
    "User-Agent": "Mozilla/5.0",
}

# --- GraphQL queries ---

PROFILE_QUERY = """
query getUserProfile($username: String!) {
  matchedUser(username: $username) {
    username
    submitStats: submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
        submissions
      }
    }
    profile {
      ranking
      reputation
      starRating
    }
  }
}
"""

TOPIC_TAGS_QUERY = """
query skillStats($username: String!) {
  matchedUser(username: $username) {
    tagProblemCounts {
      advanced {
        tagName
        problemsSolved
      }
      intermediate {
        tagName
        problemsSolved
      }
      fundamental {
        tagName
        problemsSolved
      }
    }
  }
}
"""

CONTEST_HISTORY_QUERY = """
query userContestRankingInfo($username: String!) {
  userContestRanking(username: $username) {
    attendedContestsCount
    rating
    globalRanking
    totalParticipants
    topPercentage
  }
  userContestRankingHistory(username: $username) {
    attended
    rating
    ranking
    trendDirection
    problemsSolved
    totalProblems
    finishTimeInSeconds
    contest {
      title
      startTime
    }
  }
}
"""

RECENT_SUBMISSIONS_QUERY = """
query recentAcSubmissions($username: String!, $limit: Int!) {
  recentAcSubmissionList(username: $username, limit: $limit) {
    id
    title
    titleSlug
    timestamp
  }
}
"""


async def fetch_graphql(query: str, variables: dict) -> dict:
    async with httpx.AsyncClient(timeout=15.0) as client:
        response = await client.post(
            LEETCODE_GRAPHQL_URL,
            json={"query": query, "variables": variables},
            headers=HEADERS,
        )
        response.raise_for_status()
        return response.json()


async def get_user_profile(username: str) -> Optional[dict]:
    try:
        data = await fetch_graphql(PROFILE_QUERY, {"username": username})
        user = data.get("data", {}).get("matchedUser")
        if not user:
            return None

        stats = user.get("submitStats", {}).get("acSubmissionNum", [])
        result = {"username": username, "ranking": user.get("profile", {}).get("ranking"), "solved": {}}
        for entry in stats:
            diff = entry["difficulty"].lower()
            result["solved"][diff] = entry["count"]
        return result
    except Exception as e:
        raise RuntimeError(f"Failed to fetch profile for {username}: {e}")


async def get_topic_stats(username: str) -> dict:
    try:
        data = await fetch_graphql(TOPIC_TAGS_QUERY, {"username": username})
        tag_counts = data.get("data", {}).get("matchedUser", {}).get("tagProblemCounts", {})

        all_topics = {}
        for level in ["fundamental", "intermediate", "advanced"]:
            for item in tag_counts.get(level, []):
                name = item["tagName"]
                count = item["problemsSolved"]
                if count > 0:
                    all_topics[name] = all_topics.get(name, 0) + count

        return dict(sorted(all_topics.items(), key=lambda x: x[1], reverse=True))
    except Exception as e:
        raise RuntimeError(f"Failed to fetch topic stats: {e}")


async def get_contest_history(username: str) -> dict:
    try:
        data = await fetch_graphql(CONTEST_HISTORY_QUERY, {"username": username})
        d = data.get("data", {})
        ranking = d.get("userContestRanking") or {}
        history = d.get("userContestRankingHistory") or []
        attended = [c for c in history if c.get("attended")]
        return {"ranking": ranking, "history": attended[-20:]}  # last 20 contests
    except Exception as e:
        raise RuntimeError(f"Failed to fetch contest history: {e}")


async def get_recent_submissions(username: str, limit: int = 20) -> list:
    try:
        data = await fetch_graphql(RECENT_SUBMISSIONS_QUERY, {"username": username, "limit": limit})
        return data.get("data", {}).get("recentAcSubmissionList") or []
    except Exception as e:
        raise RuntimeError(f"Failed to fetch recent submissions: {e}")
