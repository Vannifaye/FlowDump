declare module 'imagesloaded' {
  interface ImagesLoadedInstance {
    on(event: string, callback: () => void): void
  }
  function imagesLoaded(elem: Element | string, options?: object): ImagesLoadedInstance
  function imagesLoaded(elem: Element | string, callback?: () => void): ImagesLoadedInstance
  export = imagesLoaded
}
