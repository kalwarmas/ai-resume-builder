export const calculateScore = (resumeData, jobDescription) => {
    if (!jobDescription) return { score: 0, missingKeywords: [], matchedKeywords: [] };

    const resumeText = JSON.stringify(resumeData).toLowerCase();
    const jdText = jobDescription.toLowerCase();

    // Simple keyword extraction (remove common words, split by space/punctuation)
    const stopWords = ['a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'with', 'to', 'for', 'of', 'at', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must'];
    const jdKeywords = jdText.match(/\b(\w+)\b/g);

    if (!jdKeywords) return { score: 0, missingKeywords: [], matchedKeywords: [] };

    const uniqueJdKeywords = [...new Set(jdKeywords)].filter(w => !stopWords.includes(w) && w.length > 3);

    const matchedKeywords = uniqueJdKeywords.filter(keyword => resumeText.includes(keyword));
    const missingKeywords = uniqueJdKeywords.filter(keyword => !resumeText.includes(keyword));

    const score = Math.round((matchedKeywords.length / uniqueJdKeywords.length) * 100);

    return { score, missingKeywords, matchedKeywords };
};
