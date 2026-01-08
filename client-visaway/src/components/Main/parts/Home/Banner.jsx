const Banner = () => {
  return (
    <div className="carousel w-full h-[500px]">
        {/* Slide 1 */}
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://images.pexels.com/photos/15521536/pexels-photo-15521536/free-photo-of-lanterns-hanging-over-chinatown-in-london.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          className="w-11/12 mx-auto rounded-3xl object-cover"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide5" className="btn btn-circle bg-gray-600 text-white">
            ❮
          </a>
          <a href="#slide2" className="btn btn-circle bg-gray-600 text-white">
            ❯
          </a>
        </div>
      </div>
      {/* Slide 2 */}
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://images.pexels.com/photos/1029115/pexels-photo-1029115.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          className="w-11/12 mx-auto rounded-3xl object-cover"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle bg-gray-600 text-white">
            ❮
          </a>
          <a href="#slide3" className="btn btn-circle bg-gray-600 text-white">
            ❯
          </a>
        </div>
      </div>
      {/* Slide 3 */}
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://images.pexels.com/photos/436850/pexels-photo-436850.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          className="w-11/12 mx-auto rounded-3xl object-cover"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle bg-gray-600 text-white">
            ❮
          </a>
          <a href="#slide4" className="btn btn-circle bg-gray-600 text-white">
            ❯
          </a>
        </div>
      </div>
      {/* Slide 4 */}
      <div id="slide4" className="carousel-item relative w-full">
        <img
          src="https://images.pexels.com/photos/247616/pexels-photo-247616.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          className="w-11/12 mx-auto rounded-3xl object-cover lg:object-top"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide3" className="btn btn-circle bg-gray-600 text-white">
            ❮
          </a>
          <a href="#slide5" className="btn btn-circle bg-gray-600 text-white">
            ❯
          </a>
        </div>
      </div>
      {/* Slide 5 */}
      <div id="slide5" className="carousel-item relative w-full">
        <img
          src="https://images.pexels.com/photos/2235304/pexels-photo-2235304.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          className="w-11/12 mx-auto rounded-3xl object-cover"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide4" className="btn btn-circle bg-gray-600 text-white">
            ❮
          </a>
          <a href="#slide1" className="btn btn-circle bg-gray-600 text-white">
            ❯
          </a>
        </div>
      </div>
    </div>
  );
};

export default Banner;
