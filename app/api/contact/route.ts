import { NextRequest, NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()
    
    // Create contact inquiry in Cosmic
    await cosmic.objects.insertOne({
      type: 'contact-inquiries',
      title: `Contact Inquiry - ${formData.name}`,
      metadata: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || '',
        subject: formData.subject,
        message: formData.message,
        service_interest: formData.service_interest || 'both',
        inquiry_date: new Date().toISOString(),
        status: 'New'
      }
    })

    // Here you would typically send an email notification
    // For now, we'll just return success
    
    return NextResponse.json({ 
      message: 'Contact inquiry submitted successfully' 
    }, { status: 200 })
    
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Failed to submit contact inquiry' },
      { status: 500 }
    )
  }
}