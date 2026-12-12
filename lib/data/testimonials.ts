export interface Testimonial {
  id: string
  name: string
  location: string
  tour: string
  text: string
  rating: number
}

// Add real client testimonials here. The section only renders when this
// array has entries, so no invented reviews are ever displayed.
export const testimonials: Testimonial[] = []
