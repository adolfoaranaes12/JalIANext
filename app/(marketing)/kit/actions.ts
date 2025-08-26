'use server'

export async function submitLead(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const company = formData.get('company') as string
    const role = formData.get('role') as string
    const phone = formData.get('phone') as string

    // Validate required fields
    if (!name || !email) {
      return { success: false, error: 'Name and email are required' }
    }

    // TODO: Add your actual submission logic here
    // Example: Save to database, send email, etc.
    console.log('Lead submission:', { name, email, company, role, phone })

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500))

    return { success: true }
  } catch (error) {
    console.error('Lead submission error:', error)
    return { success: false, error: 'Submission failed. Please try again.' }
  }
}
