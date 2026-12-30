// Reproduce YouTube, Vimeo o un archivo de video (mp4/webm) según la URL.
function parse(url) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { iframe: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0` };
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return { iframe: `https://player.vimeo.com/video/${vm[1]}` };
  return { file: url };
}

export default function VideoPlayer({ url, title }) {
  const src = parse(url);
  return (
    <div className="aspect-video bg-black">
      {src.iframe ? (
        <iframe
          src={src.iframe}
          title={title}
          className="w-full h-full"
          allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <video src={src.file} controls playsInline className="w-full h-full" />
      )}
    </div>
  );
}
