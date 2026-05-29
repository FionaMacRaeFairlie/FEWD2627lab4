export default function DisplayFood({ items, handleOrder }) {
  let availableItems = items.filter((item) => item.available === "yes");
  let imageDetails = availableItems.map((item) => {
    let imageId = item.id;
    let imageName = item.name;
    let imagePath = `.\\images\\${imageId}.jpg`;
    let imageDetail = { imageName, imageId, imagePath };
    return imageDetail;
  });

  const handleClick = (e, info) => {
    handleOrder(e, info);
    console.log(info);
  };

  return (
    <div className="container py-4">
      <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-md-3">
        {imageDetails.map((details) => (
          <div
            className="card"
            key={details.imageId}
            onClick={(e) => handleClick(e, details.imageName)}
          >
            <div className="ratio ratio-1x1 rounded-circle overflow-hidden">
              <img
                src={details.imagePath}
                className="card-img-top img-cover"
                alt="food"
              />
            </div>
            <div className="card-body">
              <p>{details.imageName}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
