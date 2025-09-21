// let mapToken = mapToken
// console.log(mapToken);
// mapboxgl.accessToken = mapToken;
// const map = new mapboxgl.Map({
//     container: 'map',
//     style: 'mapbox://styles/mapbox/standard',
//     center: listing.geometry.coordinates, 
//     zoom: 9
// });

// // disable map rotation using right click + drag
// map.dragRotate.disable();

// // disable map rotation using touch rotation gesture
// map.touchZoomRotate.disableRotation();


// const marker = new mapboxgl.Marker()
//     .setLngLat(listingSchema.geometry.coordinates)
//     .setPopup(new mapboxgl.Popup({ offset: 25 })
//     .setHTML(`<h4>${listing.location}</h4><p>Exact location provided after booking</p>`))
//     .addTo(map)