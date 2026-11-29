1 **Think.** `cleanEmail` returns a new string. After `const e = " A@B.org "; cleanEmail(e);`, what is the value of `e`? Why?  
--> e is still " A@B.org " because the function returns a new string but does not change the original variable.

2 **Think.** In TODO 1, what goes wrong if you test `grade >= 10` **first**? Try it with `letter(17)`.  
--> If we test grade >= 10 first, letter(17) would return "D" instead of "A" because it would be the first condition checked and it would be true since 17 is greater than 10.

3 **Think.** Why does `withPrice` need the spread syntax? What would happen to `products[0]` if you wrote `product.price = newPrice; return product;`?  
--> We need the spread syntax so that we can add the new price without changing the original product. products[0] would change if we modified the price directly.

4 **Think.** In TODO 1, try `"title"` without the `#`. The `<h1>` does not change, but look at the browser tab. Which element did `querySelector` find, and why?  
--> It found the title element because querySelector("title") looks for an HTML tag and not an ID.

5 **Think.** Add a sixth meal to the `meals` array, without touching the HTML. What changes on the page, and why is building the page from data useful?  
--> The number of meals increases and the new meal appears on the page. It is useful to build the page from data because we don't need to change the HTML manually.

6 **Think.** Suppose you move the code of TODO 1 into a function `addOne()`, and then write `plus.addEventListener("click", addOne());` with parentheses. What happens, and why? (Lecture 5 §27)  
--> It will run immediately without waiting for the button to be clicked because addOne() calls the function directly.

7 **Think.** Comment out TODO 1 and submit a name. What happens to the page and to your list? Why?  
--> The name appears but the page reloads automatically and the name disappears because the form is submitted normally.