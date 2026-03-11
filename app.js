/**
 <div>
    <h1 id="heading">Hello, World!</h1>
    <p id="paragraph">Welcome to React class!</p>
 </div>
 -------------------------------
<div id="parent">
    <div id="child">
        <h1>i'm h1 tag 1</h1>
        <h1>i'm h1 tag 2</h1>
    </div>
    <div id="child2">
        <h1>i'm h1 tag 3</h1>
        <h1>i'm h1 tag 4</h1>
    </div>
</div>
--------------------------------
 */

// const heading = React.createElement("h1", { id: "heading" }, "Hello, World!");
// const paragraph = React.createElement(
//   "p",
//   { id: "paragraph" },
//   "Welcome to React class!",
// );
const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "i'm h1 tag 1"),
    React.createElement("h1", {}, "i'm h1 tag 2"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "i'm h1 tag 3"),
    React.createElement("h1", {}, "i'm h1 tag 4 "),
  ]),
]);
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
