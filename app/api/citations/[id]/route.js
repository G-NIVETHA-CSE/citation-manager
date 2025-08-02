import dbConnect from '@/lib/mongodb';
import Citation from '@/models/Citation';

export async function DELETE(request, { params }) {
  await dbConnect();
  const { id } = params;
  await Citation.findByIdAndDelete(id);
  return new Response('Deleted', { status: 200 });
}

export async function PUT(request, { params }) {
  await dbConnect();
  const { id } = params;
  const data = await request.json();

  const updated = await Citation.findByIdAndUpdate(
    id,
    { title: data.title, source: data.source, year: data.year },
    { new: true }
  );

  return Response.json(updated);
}
