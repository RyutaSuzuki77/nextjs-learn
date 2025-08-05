import { NextResponse } from "next/server";

export async function GET() {
    const users: { id: number, name: string }[] = [
        { id: 1, name: "mike"},
        { id: 2, name: "john"}
    ];

    return NextResponse.json(users);
}