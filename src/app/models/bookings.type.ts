export type Booking = {
    id: number,
    name: string,
    time: Date,
    status: 'pending' | 'completed' | string
}