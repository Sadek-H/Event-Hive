import type { NextFunction, Request, Response } from "express";
export declare const eventControll: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const geteventcontroll: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const geteventcontrollid: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateeventcontrol: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteeventcontroller: (req: Request, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
//# sourceMappingURL=event.controller.d.ts.map