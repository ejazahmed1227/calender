// src/types.ts
export interface CalenderEvent {
    id: string;
    title: string;
    startDate: Date;  // ISO date string (YYYY-MM-DD)
    endDate: Date;    // ISO date string (YYYY-MM-DD)
    color?: string;
}



