def suggest_replies(category, sentiment, priority):
    """
    Category, sentiment, aur priority ke basis par
    3 suggested replies deta hai agent ke liye
    """

    suggestions = []

    # Sentiment ke hisab se opening line
    if sentiment == 'negative':
        opening = "I'm really sorry for the inconvenience you've experienced. "
    elif sentiment == 'positive':
        opening = "Thank you so much for reaching out! "
    else:
        opening = "Thanks for contacting us. "

    # Category ke hisab se templates
    templates = {
        'billing': [
            opening + "I've looked into your billing concern and I'm escalating this to our finance team right away. You should see a resolution within 24-48 hours.",
            opening + "I understand billing issues can be frustrating. Could you please share your transaction ID so I can investigate this further?",
            opening + "I've noted your billing issue and initiated a review. We'll process any applicable refund as soon as possible.",
        ],
        'technical': [
            opening + "I've logged this technical issue with our engineering team. Could you let me know what device/browser you're using so we can reproduce it?",
            opening + "This looks like a known issue we're actively working on. In the meantime, try clearing your cache and logging in again.",
            opening + "Thanks for the details. I'm escalating this to our technical team and will update you within a few hours.",
        ],
        'account': [
            opening + "I can help you with your account settings. Could you confirm your registered email so I can verify your account?",
            opening + "I've reviewed your account request and will process the changes shortly. You'll receive a confirmation email once done.",
            opening + "For account security, I'll need to verify a few details before making changes. Can you confirm when you last logged in?",
        ],
        'general': [
            opening + "I've received your message and I'm looking into it right now. I'll get back to you shortly with an update.",
            opening + "Thanks for reaching out. Could you provide a bit more detail so I can assist you better?",
            opening + "I appreciate you bringing this to our attention. Let me check this and respond within the day.",
        ],
    }

    suggestions = templates.get(category, templates['general'])

    # Urgent priority ke liye extra note
    if priority == 'urgent':
        suggestions = [s + " Given the urgency, I'm prioritizing this ticket immediately." for s in suggestions]

    return suggestions