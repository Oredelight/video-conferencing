import bcrypt from "bcrypt";

const generateHash = (password: string): Promise<string> => {
    return bcrypt.hash(password, 10);
};

const VerifyPassword = async (password : string, hash : string) : Promise<boolean> => {
    return await bcrypt.compare(password, hash);
}

export { generateHash, VerifyPassword};
