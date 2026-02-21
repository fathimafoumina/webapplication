<!DOCTYPE html>
<html>
<head>
  <title>DOM Event Handling</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Responsive -->
</head>
<body>

  <h2>DOM Event Handling Demo</h2>

  <!-- 1. Click Event -->
  <button id="clickBtn">Click Me</button>
  <p id="clickResult"></p>

  <!-- 2. Mouseover Event -->
  <div id="hoverBox" style="width:120px;height:120px;border:1px solid black;margin-top:10px;">
    Hover here
  </div>
  <p id="hoverResult"></p>

  <!-- 3. Input Event -->
  <input type="text" id="nameInput" placeholder="Type your name">
  <p id="inputResult"></p>

  <script>
    // 1. Click event
    document.getElementById("clickBtn").addEventListener("click", () => {
      document.getElementById("clickResult").textContent = "Button was clicked!";
    });

    // 2. Mouseover event
    document.getElementById("hoverBox").addEventListener("mouseover", () => {
      document.getElementById("hoverResult").textContent = "Mouse is Over the box!";
    });

    // 3. Input event
    document.getElementById("nameInput").addEventListener("input", (e) => {
      document.getElementById("inputResult").textContent = "Hello, " + e.target.value;
    });
  </script>

</body>
</html>