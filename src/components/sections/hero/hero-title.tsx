import { EachWorld } from "@components/elements";
import type { WorldContents } from "@config/world-contents";

export function HeroTitle({ contents }: { contents: WorldContents }) {
  return (
    <h1 className="my-2 font-display text-6xl tracking-tighter text-balance xs:text-7xl md:my-4 md:text-8xl not-web3:md:leading-display xl:my-6 xl:text-9xl 2xl:text-10xl 3xl:text-11xl web3:text-5xl web3:xs:text-6xl web3:lg:text-7xl web3:xl:text-8xl web3:3xl:text-9xl">
      <EachWorld>
        {({ id }) => {
          const [start, end] = contents[id].title;
          return (
            <>
              {start} <em className="text-primary md:block web3:block">{end}</em>
            </>
          );
        }}
      </EachWorld>
    </h1>
  );
}
