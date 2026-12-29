export const projects = [
  {
    title: 'NDR Rescue',
    category: 'Full-stack project',
    description: 'A WhatsApp-style chat agent that helps rescue failed cash-on-delivery orders. It can book re-attempts, handle address updates and returns, and hand over to a human through an operations console.',
    tags: ['Python', 'Django', 'PostgreSQL'],
    art: 'orbit',
    featured: true,
    url: 'https://github.com/maheshthalari2609/ndr-rescue'
  },
  {
    title: 'M.A.E.S.T.R.O',
    category: 'Data analysis',
    description: 'Statistical trend analysis for understanding patterns in business data.',
    tags: ['Python', 'Statistics', 'Predictive modeling'],
    art: 'chart',
    featured: true,
    study: {
      problem: 'Business data can contain useful trends that are difficult to interpret from raw observations alone.',
      approach: 'Built a statistical analysis model in Python and applied data analysis and estimation techniques to identify patterns.',
      consideration: 'A useful question when reviewing this approach is how much model complexity is needed to produce interpretable results.',
      result: 'The model supported data-driven decision-making through structured trend analysis.'
    }
  },
  {
    title: 'Real-Time Object Detection',
    category: 'Computer vision',
    description: 'A live detection pipeline for pedestrian monitoring and vehicle tracking.',
    tags: ['Python', 'OpenCV', 'YOLOv8'],
    art: 'target',
    featured: false,
    study: {
      problem: 'Live video applications need to identify pedestrians and vehicles quickly enough for continuous monitoring.',
      approach: 'Implemented a pipeline with OpenCV and YOLOv8, fine-tuned custom detection models and integrated live video.',
      consideration: 'Detection speed and domain-specific accuracy both matter. The balance depends on the camera feed and intended use.',
      result: 'The pipeline achieved a 20% improvement in detection speed.'
    }
  },
  {
    title: 'Real-Time Face Detection',
    category: 'Computer vision',
    description: 'A camera-based face detection application designed for varied lighting and environments.',
    tags: ['Python', 'OpenCV', 'Deep learning'],
    art: 'frame',
    featured: false,
    study: {
      problem: 'Face detection on a live camera feed needs to handle changes in lighting and environment.',
      approach: 'Integrated a live camera feed with OpenCV and deep learning models, then fine-tuned custom detection models.',
      consideration: 'A useful evaluation would compare performance across lighting conditions and frame rates.',
      result: 'The application supported continuous live monitoring.'
    }
  }
];
