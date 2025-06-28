
// import React from 'react';

// export const VideoCard = ({ url, title }) => {
//   return (
//     <div className="video-item mb-4">
//       <iframe
//         width="100%"
//         height="180"
//         src={url}
//         title={title}
//         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//         allowFullScreen
//         className="w-full aspect-video rounded-xl transform group-hover:scale-[1.03] transition-transform duration-300"
//       ></iframe>
//     </div>
//   );
// };



import React from 'react';

export const VideoCard = ({ url, title }) => {
  return (
      <div className="overflow-hidden rounded-xl">
        <iframe
          width="100%"
          height="180"
          src={url}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full aspect-video rounded-xl transform group-hover:scale-[1.03] transition-transform duration-300 border-none"
        ></iframe>
    </div>
  );
};