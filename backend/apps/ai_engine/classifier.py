def classify_category(text):
    """
    Ticket text ke basis par category predict karta hai
    """
    text = text.lower()

    keywords = {
        'billing': ['payment', 'bill', 'invoice', 'charge', 'refund', 'subscription', 'price', 'money', 'card', 'transaction'],
        'technical': ['error', 'bug', 'crash', 'not working', 'issue', 'login', 'password', 'broken', 'fail', 'loading', 'slow', 'server'],
        'account': ['account', 'profile', 'email change', 'delete account', 'username', 'settings', 'verification'],
    }

    scores = {'billing': 0, 'technical': 0, 'account': 0, 'general': 0}

    for category, words in keywords.items():
        for word in words:
            if word in text:
                scores[category] += 1

    # Sabse zyada matching category select karo
    best_category = max(scores, key=scores.get)

    # Agar koi bhi keyword match nahi hua, 'general' rakho
    if scores[best_category] == 0:
        return 'general'

    return best_category