"use client";
import { useState, useEffect } from "react";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <Feed />
        </div>
      </main>
    </div>
  );
}

interface Video {
  id: string;
  video_id: string;
  title: string;
  link: string;
  author: {
    name: string;
    uri: string;
  };
  published: string;
  media: {
    thumbnail: string;
    description: string;
    avg_rating: number;
    view: number;
  };
}

function Feed() {
  async function getFeed() {
    console.log("getting feed!");
    const response = await fetch(`${process.env.NEXT_PUBLIC_FEED_URL}/feed`);
    const data = await response.json();
    setFeed(data);

    // setFeed([
    //   {
    //     id: "yt:channel:tinbF-Q-fVthA0qrFQTgXQ",
    //     video_id: "kNbMEsKLjX8",
    //     title: "Mother's Day in El Salvador",
    //     link: "https://www.youtube.com/channel/UCtinbF-Q-fVthA0qrFQTgXQ",
    //     author: {
    //       name: "CaseyNeistat",
    //       uri: "https://www.youtube.com/channel/UCtinbF-Q-fVthA0qrFQTgXQ",
    //     },
    //     published: "2026-05-11T17:25:50+00:00",
    //     media: {
    //       thumbnail: "https://i4.ytimg.com/vi/kNbMEsKLjX8/hqdefault.jpg",
    //       description: ">Music mixed by - https://www.gurtybeats.com/",
    //       avg_rating: 5,
    //       view: 503040,
    //     },
    //   },
    // ]);
  }

  const [feed, setFeed] = useState<Video[] | null>(null);

  useEffect(() => {
    getFeed();
  }, []);

  return (
    <div>
      <div className="max-w-xs leading-10 tracking-tight text-black dark:text-zinc-50">
        {feed == null && <div>Loading...</div>}
        {feed && feed.length == 0 && <div>No videos</div>}
        {feed &&
          feed.map((video) => (
            <div key={video.id}>
              <Preview video={video} />
            </div>
          ))}
      </div>
    </div>
  );
}

interface PreviewProps {
  video: Video;
}
const Preview = ({ video }: PreviewProps) => {
  const [player, setPlayer] = useState<boolean>(false);
  return (
    <div key={video.id}>
      {player ? (
        <iframe
          width="560"
          height="315"
          src={`https://www.youtube.com/embed/${video.video_id}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <img
          className="cursor-pointer"
          src={video.media.thumbnail}
          alt={video.title}
          onClick={() => setPlayer((cur) => !cur)}
        />
      )}
      <div
        className="cursor-pointer text-lg font-bold"
        onClick={() => setPlayer((cur) => !cur)}
      >
        {video.title}
      </div>
      <div>{video.author.name}</div>
    </div>
  );
};
