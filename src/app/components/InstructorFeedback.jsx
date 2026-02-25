
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm, Controller } from 'react-hook-form';
import { authService } from '../services/authService';
import { feedbackService } from '../services/feedbackService';
import { mockInstructors } from '../data/mockData';
import { ArrowLeft, Star } from 'lucide-react';
import { toast } from 'sonner';

export default function InstructorFeedback() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const [ratingUI, setRatingUI] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      instructorId: '',
      rating: 0,
      comments: ''
    }
  });

  const selectedInstructorId = watch('instructorId');

  const onSubmit = async (data) => {
    if (!user) {
      toast.error("You must be logged in.");
      return;
    }

    const instructor = mockInstructors.find(
      (i) => i.id === data.instructorId
    );

    if (!instructor) {
      toast.error("Invalid instructor selected.");
      return;
    }

    try {
      setIsSubmitting(true);

      const newFeedback = {
        id: crypto.randomUUID(), // ✅ Unique ID
        studentId: user.id,
        studentName: user.name,
        type: 'instructor',
        targetId: data.instructorId,
        targetName: instructor.name,
        rating: data.rating,
        comments: data.comments.trim(),
        category: `${instructor.name} (Instructor)`, // ✅ FIXED (no undefined)
        timestamp: new Date().toISOString(), // ✅ Needed for charts
        status: 'submitted'
      };

      feedbackService.submitFeedback(newFeedback);

      toast.success("Instructor feedback submitted successfully! 🎉");

      reset();
      setRatingUI(0);

      setTimeout(() => {
        navigate('/student');
      }, 800);

    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>

      <header className="header">
        <div className="brand">
          <button className="btn-outline" onClick={() => navigate('/student')}>
            <ArrowLeft style={{width:16,height:16,marginRight:8}} /> Back
          </button>
        </div>
      </header>

      <div className="container">
        <div className="card">
          <div style={{marginBottom:8}}>
            <h2 style={{margin:0}}>Instructor Feedback</h2>
            <div style={{color:'#64748b',fontSize:13}}>Evaluate your instructor's teaching effectiveness</div>
          </div>

          <div>
            <form onSubmit={handleSubmit(onSubmit)} style={{display:'grid',gap:16}}>

              {/* Instructor Selection */}
              <div>
                <label style={{display:'block',fontWeight:600,marginBottom:6}}>Select Instructor</label>
                <Controller
                  name="instructorId"
                  control={control}
                  rules={{ required: "Please select an instructor" }}
                  render={({ field }) => (
                    <select className="form-input" value={field.value || ''} onChange={e => field.onChange(e.target.value)}>
                      <option value="">Choose an instructor</option>
                      {mockInstructors.map((instructor) => (
                        <option key={instructor.id} value={instructor.id}>{instructor.name} - {instructor.department}</option>
                      ))}
                    </select>
                  )}
                />

                {errors.instructorId && (
                  <p style={{color:'#ef4444',fontSize:13}}>{errors.instructorId.message}</p>
                )}
              </div>

              {/* Instructor Details */}
              {selectedInstructorId && (
                <div className="card" style={{padding:12}}>
                  {(() => {
                    const instructor = mockInstructors.find(
                      (i) => i.id === selectedInstructorId
                    );

                    return instructor ? (
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Department:</span>
                          <span className="font-medium">
                            {instructor.department}
                          </span>
                        </div>

                        <div>
                          <span className="text-gray-600">Courses:</span>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {instructor.courses.map((course) => (
                              <span
                                key={course}
                                className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}

              {/* Rating */}
              <div>
                <div style={{fontWeight:600,marginBottom:6}}>Overall Rating</div>
                <Controller
                  name="rating"
                  control={control}
                  rules={{
                    required: "Please select a rating",
                    min: { value: 1, message: "Please select a rating" }
                  }}
                  render={({ field }) => (
                    <div style={{display:'flex',gap:8,alignItems:'center'}}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => {
                            setRatingUI(star);
                            field.onChange(star);
                          }}
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(0)}
                          style={{background:'transparent',border:0,cursor:'pointer'}}
                        >
                          <Star style={{width:28,height:28, color: star <= (hoveredRating || ratingUI) ? '#f59e0b' : '#d1d5db'}} />
                        </button>
                      ))}
                    </div>
                  )}
                />

                {errors.rating && (
                  <p style={{color:'#ef4444',fontSize:13}}>{errors.rating.message}</p>
                )}
              </div>

              {/* Comments */}
              <div>
                <label style={{display:'block',fontWeight:600,marginBottom:6}}>Your Feedback</label>
                <Controller
                  name="comments"
                  control={control}
                  rules={{
                    required: "Feedback is required",
                    validate: (value) =>
                      value.trim().length >= 10 ||
                      "Please provide feedback (at least 10 characters)"
                  }}
                  render={({ field }) => (
                    <textarea className="form-input" {...field} rows={6} placeholder="Please share your thoughts on teaching effectiveness, communication skills, availability, responsiveness, etc." />
                  )}
                />

                {errors.comments && (
                  <p style={{color:'#ef4444',fontSize:13}}>{errors.comments.message}</p>
                )}
              </div>

              {/* Buttons */}
              <div style={{display:'flex',gap:12}}>
                <button type="button" className="btn-outline" style={{flex:1}} onClick={() => navigate('/student')}>Cancel</button>
                <button type="submit" className="btn" style={{flex:1}} disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit Feedback'}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}