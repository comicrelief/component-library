/* Determine where to grab the URL, depending on the component type and values supplied */
const shareUrlHelper = (urlToShare, typeOfShare) => {
  // Encode the URL so we can happily pass it as a parameter, fragments and all
  const urlToShareEncoded = encodeURIComponent(urlToShare);

  // Construct all share urls
  const shareURLs = {
    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${urlToShareEncoded}`,
    LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${urlToShareEncoded}`
  };

  return shareURLs[typeOfShare];
};

export default shareUrlHelper;
