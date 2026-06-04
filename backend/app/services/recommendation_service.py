"""
Recommendation engine.
Detects weak topics and maps them to curated problem lists.
"""

from typing import Dict, List

# Topics considered important for placements (with weights)
IMPORTANT_TOPICS = {
    "Dynamic Programming": 0.25,
    "Graph": 0.25,
    "Tree": 0.15,
    "Array": 0.10,
    "String": 0.10,
    "Binary Search": 0.08,
    "Stack": 0.04,
    "Queue": 0.03,
}

# Curated problem list per topic
PROBLEM_BANK: Dict[str, List[dict]] = {
    "Dynamic Programming": [
        {"title": "House Robber", "slug": "house-robber", "difficulty": "Medium", "id": 198},
        {"title": "Coin Change", "slug": "coin-change", "difficulty": "Medium", "id": 322},
        {"title": "Longest Increasing Subsequence", "slug": "longest-increasing-subsequence", "difficulty": "Medium", "id": 300},
        {"title": "Climbing Stairs", "slug": "climbing-stairs", "difficulty": "Easy", "id": 70},
        {"title": "Partition Equal Subset Sum", "slug": "partition-equal-subset-sum", "difficulty": "Medium", "id": 416},
        {"title": "Edit Distance", "slug": "edit-distance", "difficulty": "Hard", "id": 72},
    ],
    "Graph": [
        {"title": "Number of Islands", "slug": "number-of-islands", "difficulty": "Medium", "id": 200},
        {"title": "Course Schedule", "slug": "course-schedule", "difficulty": "Medium", "id": 207},
        {"title": "Clone Graph", "slug": "clone-graph", "difficulty": "Medium", "id": 133},
        {"title": "Pacific Atlantic Water Flow", "slug": "pacific-atlantic-water-flow", "difficulty": "Medium", "id": 417},
        {"title": "Word Ladder", "slug": "word-ladder", "difficulty": "Hard", "id": 127},
        {"title": "Network Delay Time", "slug": "network-delay-time", "difficulty": "Medium", "id": 743},
    ],
    "Tree": [
        {"title": "Binary Tree Level Order Traversal", "slug": "binary-tree-level-order-traversal", "difficulty": "Medium", "id": 102},
        {"title": "Validate Binary Search Tree", "slug": "validate-binary-search-tree", "difficulty": "Medium", "id": 98},
        {"title": "Lowest Common Ancestor of a Binary Tree", "slug": "lowest-common-ancestor-of-a-binary-tree", "difficulty": "Medium", "id": 236},
        {"title": "Serialize and Deserialize Binary Tree", "slug": "serialize-and-deserialize-binary-tree", "difficulty": "Hard", "id": 297},
    ],
    "Array": [
        {"title": "Two Sum", "slug": "two-sum", "difficulty": "Easy", "id": 1},
        {"title": "Best Time to Buy and Sell Stock", "slug": "best-time-to-buy-and-sell-stock", "difficulty": "Easy", "id": 121},
        {"title": "Product of Array Except Self", "slug": "product-of-array-except-self", "difficulty": "Medium", "id": 238},
        {"title": "Trapping Rain Water", "slug": "trapping-rain-water", "difficulty": "Hard", "id": 42},
    ],
    "String": [
        {"title": "Longest Substring Without Repeating Characters", "slug": "longest-substring-without-repeating-characters", "difficulty": "Medium", "id": 3},
        {"title": "Valid Anagram", "slug": "valid-anagram", "difficulty": "Easy", "id": 242},
        {"title": "Group Anagrams", "slug": "group-anagrams", "difficulty": "Medium", "id": 49},
        {"title": "Minimum Window Substring", "slug": "minimum-window-substring", "difficulty": "Hard", "id": 76},
    ],
    "Binary Search": [
        {"title": "Binary Search", "slug": "binary-search", "difficulty": "Easy", "id": 704},
        {"title": "Search in Rotated Sorted Array", "slug": "search-in-rotated-sorted-array", "difficulty": "Medium", "id": 33},
        {"title": "Find Minimum in Rotated Sorted Array", "slug": "find-minimum-in-rotated-sorted-array", "difficulty": "Medium", "id": 153},
        {"title": "Median of Two Sorted Arrays", "slug": "median-of-two-sorted-arrays", "difficulty": "Hard", "id": 4},
    ],
    "Stack": [
        {"title": "Valid Parentheses", "slug": "valid-parentheses", "difficulty": "Easy", "id": 20},
        {"title": "Daily Temperatures", "slug": "daily-temperatures", "difficulty": "Medium", "id": 739},
        {"title": "Largest Rectangle in Histogram", "slug": "largest-rectangle-in-histogram", "difficulty": "Hard", "id": 84},
    ],
}

WEAK_THRESHOLD = 15  # Fewer than this = weak topic


def detect_weak_topics(topic_counts: Dict[str, int]) -> List[str]:
    """Return list of important topics where user is weak."""
    weak = []
    for topic, _ in IMPORTANT_TOPICS.items():
        # Match topic names loosely (LeetCode uses variations)
        matched_count = 0
        for key, count in topic_counts.items():
            if topic.lower() in key.lower() or key.lower() in topic.lower():
                matched_count += count
        if matched_count < WEAK_THRESHOLD:
            weak.append(topic)
    return weak


def get_recommendations(weak_topics: List[str], limit_per_topic: int = 3) -> List[dict]:
    """Return recommended problems for weak topics."""
    recommendations = []
    for topic in weak_topics:
        problems = PROBLEM_BANK.get(topic, [])
        for p in problems[:limit_per_topic]:
            recommendations.append({
                **p,
                "topic": topic,
                "url": f"https://leetcode.com/problems/{p['slug']}/",
            })
    return recommendations


def calculate_readiness_score(topic_counts: Dict[str, int]) -> dict:
    """
    Calculate interview readiness score out of 100.
    Weighted by topic importance. Score per topic = min(solved/30, 1) * 100.
    """
    scores = {}
    total_score = 0.0
    TARGET = 30  # problems needed to be "strong" in a topic

    for topic, weight in IMPORTANT_TOPICS.items():
        matched = 0
        for key, count in topic_counts.items():
            if topic.lower() in key.lower() or key.lower() in topic.lower():
                matched += count
        topic_score = min(matched / TARGET, 1.0) * 100
        scores[topic] = round(topic_score)
        total_score += topic_score * weight

    return {
        "overall": round(total_score),
        "breakdown": scores,
    }
