// Submissions are closed, so no task form is mounted: nothing can be typed,
// autosaved or submitted. The backend rejects writes too.
const TaskSubmission = () => (
  <div className="w-full profile py-6">
    <div className="text-white w-full h-full">
      <div className="w-full h-full nes-container is-rounded is-dark dark-nes-container text-sm relative tasksubmission-box">
        <div className="h-auto mb-4 text-lg">Task Submission</div>
        <p role="status" className="min-h-40 flex items-center justify-center text-center">
          The submissions window has closed
        </p>
      </div>
    </div>
  </div>
);

export default TaskSubmission;
