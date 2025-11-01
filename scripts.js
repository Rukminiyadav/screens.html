// script.js
// document.querySelector(".approve").addEventListener("click", () => {
//     alert("Meeting Approved!");
//   });
document.querySelector(".approve").addEventListener("click", async () => {
  const formData = new FormData(document.getElementById("meetingForm"));
  const data = Object.fromEntries(formData.entries());
  try {
    const response = await fetch('http://localhost:5000/meetings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    alert(result.message);
  } catch (err) {
    console.error(err);
    alert("Error submitting meeting data!");
  }
});
 
document.querySelector(".edit").addEventListener("click", () => {
    alert("Edit Mode Enabled!");
  });
  
document.querySelector(".previous").addEventListener("click", () => {
    alert("Previous page!");
  });
  
document.querySelector(".next").addEventListener("click", () => {
    alert("Next page!");
  });
  

  async function fetchMeetings() {
    try {
      const response = await fetch('http://localhost:5000/meetings'); 
      if (!response.ok) throw new Error("Failed to fetch meetings");
      const meetings = await response.json();
      console.log(meetings); 
      // Render data into your HTML 
    } catch (error) {
      console.error("Error fetching meetings:", error);
    }
  }
  fetchMeetings();
  
  