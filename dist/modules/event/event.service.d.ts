export declare const Eventcreate: (data: {
    title: string;
    description: string;
    category: string;
    date: string;
    location: string;
    total_seats: number;
    price: number;
}, organizer_id: number) => Promise<any>;
export declare const geteventservice: () => Promise<any[]>;
export declare const geteventserviceid: (Id: number) => Promise<any>;
export declare const updateeventservice: (id: number, data: any, organizer_id: number) => Promise<any>;
export declare const deleteeventService: (id: number, organizer_id: number) => Promise<any>;
//# sourceMappingURL=event.service.d.ts.map