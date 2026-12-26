import { NextResponse } from "next/server";
import prisma from "@/app/libs/prismadb";

export const dynamic = "force-dynamic";

// Лёгкий запрос к MongoDB, чтобы кластер не засыпал/не отключался от неактивности
export async function GET() {
    try {
        await prisma.$runCommandRaw({ ping: 1 });
        return NextResponse.json({ ok: true, time: new Date().toISOString() });
    } catch (error) {
        return NextResponse.json({ ok: false }, { status: 500 });
    }
}
