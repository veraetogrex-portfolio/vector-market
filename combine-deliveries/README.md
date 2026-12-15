# VECTOR Market — Combine deliveries

**Two deliveries. One courier. $3.50 saved.**

![VECTOR Market — Combine deliveries preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-market/combine-deliveries](https://veraetogrex-portfolio.github.io/vector-market/combine-deliveries/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-market/combine-deliveries/mockup/vector-market-combine-deliveries.html)

A desktop grocery app on smoky glass: combine a second basket with today's order and the extra courier trip disappears from the map, watch the groceries drop into the open bag, preview one courier riding both bags to your door, then merge two receipts into one. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The app opens on Shop for Mina Park at 42 Linden Row, Tue, Dec 15 · 16:05: aisles, today's shelf with six photos, picks for the basket and, on the right, Your deliveries today — a district map with two couriers on two routes, Sam at 16:30 for order #1842 and Leo at 19:00 for a new basket of sourdough, eggs, strawberries and olive oil, 2 deliveries · $7.00.
- Click Combine deliveries: Leo's line retracts along the streets back to the store, Leo fades, his bag lands on Sam's rack and the card turns to 1 delivery · $3.50, with the 19:00 trip struck out.
- Open Basket: the new basket and a top view of the two open bags of #1842, with four dashed places left in bag 2. Click Pack with #1842: the four groceries fly from the list into those places one after another, bag 2 goes 3 → 7 items and the order 12 items · 2 bags.
- Open Delivery: the district map with Sam at the store carrying both bags. Click Preview route: Sam rides Market St, Elm Ave and Linden Row with the orange line drawing behind him, and the bar turns to Arriving together · 16:30.
- Open Orders: order #1842 placed today at 15:10 and two paper receipts, $28.70 and $32.50. Click Confirm merge: the second receipt slides into #1842, one receipt lists 12 items for $57.70 (was $61.20), and the card says 12 items · 2 bags · 1 delivery, You saved $3.50.
- Click Shop in the sidebar to start over: two deliveries, bag 2 with three items, two receipts.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `combine-deliveries/index.html`, or copy the three files from `combine-deliveries/` into your project.

## License

MIT
