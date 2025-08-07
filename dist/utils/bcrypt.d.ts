export default class BCrypt {
    generateHash: (password: string) => Promise<string>;
    verifyPassword: (password: string, hash: string) => Promise<boolean>;
}
