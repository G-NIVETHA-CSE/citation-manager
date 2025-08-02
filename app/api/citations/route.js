import dbConnect from '@/lib/mongodb';
import Citation from '@/models/Citation';

export async function GET() {
  await dbConnect();
  const citations = await Citation.find({});
  return Response.json(citations);
}

export async function POST(request) {
  await dbConnect();
  const body = await request.json();

  const citation = await Citation.create({
    title: body.title,
    source: body.source,
    year: body.year,
  });

  return Response.json(citation);
}
