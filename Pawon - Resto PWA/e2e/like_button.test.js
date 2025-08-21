Feature('Liking and Unliking a Restaurant in Detail Page');

Scenario('should add a restaurant to favorites', async ({ I }) => {
    I.amOnPage('/');
    I.waitForElement('.list_item_title', 20); // Wait for list item to load
    I.waitForElement("a[href='#/detail/fnfn8mytkpmkfw1e867']", 20); // Wait for the specific restaurant link to load
    I.scrollTo("a[href='#/detail/fnfn8mytkpmkfw1e867']");
    I.forceClick("a[href='#/detail/fnfn8mytkpmkfw1e867']");
    I.waitForElement("#add-favorite-button",5);
    I.click("#add-favorite-button")
    I.wait(10);
  });
  