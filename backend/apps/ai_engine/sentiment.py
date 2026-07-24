from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

analyzer = SentimentIntensityAnalyzer()


def analyze_sentiment(text):
    """
    Text ka sentiment detect karta hai: positive, negative, ya neutral
    """
    try:
        scores = analyzer.polarity_scores(text)
        compound = scores['compound']

        if compound >= 0.05:
            return 'positive'
        elif compound <= -0.05:
            return 'negative'
        else:
            return 'neutral'

    except Exception as e:
        print(f"Sentiment analysis error: {e}")
        return 'neutral'