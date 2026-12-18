export declare const createEvent: (title: string, description: string, category: string, date: string, location: string, total_seats: number, price: number, organizer_id: number) => Promise<any>;
export declare const getevents: () => Promise<any[]>;
export declare const geteventsid: (Id: number) => Promise<any>;
export declare const updateevent: (id: number, data: any) => Promise<any>;
export declare const eventdelete: (id: number) => Promise<any>;
//# sourceMappingURL=event.repository.d.ts.map