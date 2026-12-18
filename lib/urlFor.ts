import { client } from '../sanity/lib/client';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';

const builder = createImageUrlBuilder(client);

function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export default urlFor;
