import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm, Controller } from 'react-hook-form';
import { authService } from '../services/authService';
import { feedbackService } from '../services/feedbackService';
import { mockCourses } from '../data/mockData';
import { ArrowLeft, Star } from 'lucide-react';
import { toast } from 'sonner';

export default function CourseFeedback() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const [ratingUI, setRatingUI] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      courseId: '',
      rating: 0,
      comments: ''
    }
  });

  const selectedCourseId = watch('courseId');

  const onSubmit = async (data) => {
    if (!user) {
      toast.error("You must be logged in.");
      return;
    }

    const course = mockCourses.find(c => c.id === data.courseId);
    if (!course) {
      toast.error("Invalid course selected.");
      return;
    }

    try {
      setIsSubmitting(true);

      const newFeedback = {
        id: crypto.randomUUID(), // ✅ Unique ID
        studentId: user.id,
        studentName: user.name,
        type: 'course',
        targetId: data.courseId,
        targetName: `${course.code} - ${course.name}`,
        rating: data.rating,
        comments: data.comments.trim(),
        category: `${course.code} - ${course.name}`, // ✅ FIXED (no more undefined)
        timestamp: new Date().toISOString(), // ✅ Required for charts
        status: 'submitted'
      };

      feedbackService.submitFeedback(newFeedback);

      toast.success("Course feedback submitted successfully! 🎉");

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
            <h2 style={{margin:0}}>Course Feedback</h2>
            <div style={{color:'#64748b',fontSize:13}}>Share your experience and help improve course quality</div>
          </div>

          <div>
            <form onSubmit={handleSubmit(onSubmit)} style={{display:'grid',gap:16}}>

              {/* Course Selection */}
              <div>
                <label style={{display:'block',fontWeight:600,marginBottom:6}}>Select Course</label>
                <Controller
                  name="courseId"
                  control={control}
                  rules={{ required: "Please select a course" }}
                  render={({ field }) => (
                    <select className="form-input" value={field.value || ''} onChange={e => field.onChange(e.target.value)}>
                      <option value="">Choose a course</option>
                      {mockCourses.map((course) => (
                        <option key={course.id} value={course.id}>{course.code} - {course.name}</option>
                      ))}
                    </select>
                  )}
                />

                {errors.courseId && (
                  <p style={{color:'#ef4444',fontSize:13}}>{errors.courseId.message}</p>
                )}
              </div>

              {/* Course Preview */}
              {selectedCourseId && (
                <div className="card" style={{padding:12}}>
                  {(() => {
                    const course = mockCourses.find(c => c.id === selectedCourseId);
                    return course ? (
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Instructor:</span>
                          <span className="font-medium">{course.instructor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Department:</span>
                          <span className="font-medium">{course.department}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Semester:</span>
                          <span className="font-medium">{course.semester}</span>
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
                          <Star
                            style={{width:28,height:28, color: star <= (hoveredRating || ratingUI) ? '#f59e0b' : '#d1d5db'}}
                          />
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
                    minLength: {
                      value: 10,
                      message: "Please provide feedback (at least 10 characters)"
                    }
                  }}
                  render={({ field }) => (
                    <textarea
                      className="form-input"
                      {...field}
                      rows={6}
                      placeholder="Please share your thoughts on the course content, teaching methods, materials, workload, etc."
                    />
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