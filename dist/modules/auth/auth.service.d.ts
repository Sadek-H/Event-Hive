declare const registerUser: (data: {
    name: string;
    email: string;
    password: string;
    role: string;
}) => Promise<any>;
export declare const loginuser: (data: {
    email: string;
    password: string;
}) => Promise<{
    token: string;
    user: {
        id: any;
        name: any;
        email: any;
        role: any;
    };
}>;
export default registerUser;
//# sourceMappingURL=auth.service.d.ts.map