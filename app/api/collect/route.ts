import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return NextResponse.json(
                { error: 'Invalid payload. Expected a JSON object.' },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db('dynamic_project_db');
        const collection = db.collection('submissions');

        const documentToInsert = {
            ...body,
            receivedAt: new Date(),
        };

        const result = await collection.insertOne(documentToInsert);

        return NextResponse.json(
            {
                success: true,
                message: 'Dynamic data saved successfully!',
                insertedId: result.insertedId,
            },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error', details: error.message },
            { status: 500 }
        );
    }
}