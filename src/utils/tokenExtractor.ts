export const tokenExtractor = ( bearerToken: string ): string => {
    const token = bearerToken && bearerToken.split(' ')[1];
    return token;
}