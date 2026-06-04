"""
AI Coach — powered by Claude via Anthropic API.
Analyzes user's LeetCode profile and answers questions.
"""

import anthropic
from app.core.config import settings


def build_system_prompt(profile: dict, topic_stats: dict, weak_topics: list, readiness: dict) -> str:
    solved = profile.get("solved", {})
    total = solved.get("all", 0) or sum(solved.values())
    easy = solved.get("easy", 0)
    medium = solved.get("medium", 0)
    hard = solved.get("hard", 0)
    ranking = profile.get("ranking", "unknown")

    top_topics = list(topic_stats.items())[:8]
    topic_summary = ", ".join(f"{t}: {c}" for t, c in top_topics)

    return f"""You are an expert coding interview coach. You're analyzing the LeetCode profile of user: {profile.get('username', 'unknown')}.

THEIR STATS:
- Total solved: {total} (Easy: {easy}, Medium: {medium}, Hard: {hard})
- LeetCode ranking: {ranking}
- Top topics: {topic_summary}
- Weak topics (needs work): {', '.join(weak_topics) if weak_topics else 'None detected'}
- Interview readiness score: {readiness.get('overall', 0)}/100

YOUR JOB:
- Answer their question specifically based on their data above
- Be direct, actionable, and encouraging
- Give specific problem names when recommending practice
- Keep responses concise (3-5 sentences or a short bullet list)
- If they ask why they're stuck at a rating, analyze their weak topics
- Suggest a realistic weekly plan if asked about improvement

Do NOT give generic advice. Always reference their actual data."""


async def ask_coach(
    question: str,
    profile: dict,
    topic_stats: dict,
    weak_topics: list,
    readiness: dict,
    conversation_history: list = None,
) -> str:
    client = anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)

    system = build_system_prompt(profile, topic_stats, weak_topics, readiness)

    messages = conversation_history or []
    messages = messages + [{"role": "user", "content": question}]

    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=600,
        system=system,
        messages=messages,
    )

    return response.content[0].text
