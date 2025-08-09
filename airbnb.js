function scrapeAirBnB(){
  
  const cardList = document.querySelectorAll('div[data-testid="card-container"]');

  cardList.forEach(card => {
    const link = card.querySelector('a');
    const title = card.querySelector('[data-testid="listing-card-title"]')?.textContent.trim();
     const priceRawSpan = card.querySelector('.c33effx span');

      const priceRaw = priceRawSpan?.textContent.trim();

      // Traverse to the parent <div>, then get the next sibling <span>
      const priceFullSpan = priceRawSpan?.closest('.c33effx')?.nextElementSibling;
      const priceFull = priceFullSpan?.textContent.trim();
  const img = card.querySelector('img');

  const imageUrl = img?.getAttribute('src');
  const originalUrl = img?.getAttribute('data-original-uri');

    // const image = card.querySelector('img')?.getAttribute('src');

    // const href = link?.getAttribute('href');
    // const ariaLabelledBy = link?.getAttribute('aria-labelledby');

    console.log( "update",{
      title,
      priceRaw,
      priceFull,
    originalUrl
    });
  });
}