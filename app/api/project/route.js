import { NextResponse } from 'next/server';

const project = {
  name: 'Lumosity Skill Builder',
  author: 'Aishwaryaa Shree Muralitharan',
  projectType: 'UX / Educational Technology case study',
  challenge: 'Component Skills',
  coreActivity: 'Memory Matrix',
  lessonLengthMinutes: 5,
  componentSkills: ['Spatial grouping', 'Spatial mapping'],
  learningStages: ['Observe', 'Organize', 'Practice with hints', 'Try independently'],
  prototypeUrl:
    'https://www.figma.com/design/Z8axizLikyb6DsgqiCmLXl/Lumosity-Skill-Builder-Prototype?node-id=0-1&t=yqUVPPimatLgqglF-1',
};

export async function GET() {
  return NextResponse.json(project, {
    headers: {
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
