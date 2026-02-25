import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm, Controller } from 'react-hook-form';
import { authService } from '../services/authService';
import { feedbackService } from '../services/feedbackService';
import { mockServiceCategories } from '../data/mockData';
import { ArrowLeft, Star } from 'lucide-react';
import { toast } from 'sonner';

export default function ServiceFeedback() {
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
      serviceId: '',
      rating: 0,
      comments: ''
    }
  });

  const selectedServiceId = watch('serviceId');

  const onSubmit = async (data) => {
    if (!user) {
      toast.error('You must be logged in to submit feedback.');
      return;
    }

    const service = mockServiceCategories.find(
      (s) => s.id === data.serviceId
    );

    if (!service) {
      toast.error('Invalid service selected.');
      return;
    }

    try {
      setIsSubmitting(true);

      const newFeedback = {
        id: crypto.randomUUID(),
        studentId: user.id,
        studentName: user.name,
        type: 'service',
        targetId: data.serviceId,
        targetName: service.name,
        rating: data.rating,
        comments: data.comments.trim(),
        category: service.name,
        timestamp: new Date().toISOString(),
        status: 'submitted'
      };

      // Save to localStorage via service
      feedbackService.submitFeedback(newFeedback);

      toast.success('Service feedback submitted successfully! 🎉');

      // Reset form
      reset();
      setRatingUI(0);

      // Navigate after small delay (better UX)
      setTimeout(() => {
        navigate('/student');
      }, 800);

    } catch (error) {
      toast.error('Something went wrong. Please try again.');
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
            <h2 style={{margin:0}}>Institutional Services Feedback</h2>
            <div style={{color:'#64748b',fontSize:13}}>Help us improve campus facilities and services</div>
          </div>

          <div>
            <form onSubmit={handleSubmit(onSubmit)} style={{display:'grid',gap:16}}>

              {/* SERVICE SELECTION */}
              <div>
                <label style={{display:'block',fontWeight:600,marginBottom:6}}>Select Service</label>
                <Controller
                  name="serviceId"
                  control={control}
                  rules={{ required: "Please select a service" }}
                  render={({ field }) => (
                    <select className="form-input" value={field.value || ''} onChange={e => field.onChange(e.target.value)}>
                      <option value="">Choose a service category</option>
                      {mockServiceCategories.map((service) => (
                        <option key={service.id} value={service.id}>{service.name}</option>
                      ))}
                    </select>
                  )}
                />

                {errors.serviceId && (
                  <p style={{color:'#ef4444',fontSize:13}}>{errors.serviceId.message}</p>
                )}
              </div>

              {/* SERVICE DETAILS */}
              {selectedServiceId && (
                <div className="card" style={{padding:12}}>
                  {(() => {
                    const service = mockServiceCategories.find(
                      (s) => s.id === selectedServiceId
                    );
                    return service ? (
                      <div className="space-y-2 text-sm">
                        <div className="font-medium text-gray-900">
                          {service.name}
                        </div>
                        <p className="text-gray-600">
                          {service.description}
                        </p>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}

              {/* RATING */}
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

              {/* COMMENTS */}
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
                    <textarea className="form-input" {...field} rows={6} placeholder="Please share your experience. What works well? What could be improved?" />
                  )}
                />

                {errors.comments && (
                  <p style={{color:'#ef4444',fontSize:13}}>{errors.comments.message}</p>
                )}

                <p style={{fontSize:12,color:'#64748b'}}>Your feedback helps us enhance campus services for all students.</p>
              </div>

              {/* TIPS */}
              <div className="card" style={{background:'linear-gradient(90deg,#f3e8ff,#fdf2f8)',padding:12}}>
                <div style={{fontWeight:700,marginBottom:6}}>Tips for effective feedback:</div>
                <ul style={{margin:0,paddingLeft:16,color:'#6b21a8'}}>
                  <li>• Be specific about your experience</li>
                  <li>• Mention strengths and improvements</li>
                  <li>• Suggest actionable improvements</li>
                  <li>• Keep it respectful and constructive</li>
                </ul>
              </div>

              {/* BUTTONS */}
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