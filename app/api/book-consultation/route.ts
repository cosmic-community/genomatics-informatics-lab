import { NextRequest, NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()
    
    // Create appointment in Cosmic
    const appointment = await cosmic.objects.insertOne({
      type: 'appointments',
      title: `Consultation - ${formData.client_name}`,
      metadata: {
        client_name: formData.client_name,
        client_email: formData.client_email,
        client_phone: formData.client_phone || '',
        service_type: formData.service_type,
        appointment_date: formData.preferred_date,
        appointment_time: formData.preferred_time,
        consultation_type: formData.consultation_type,
        message: formData.message || '',
        status: 'Pending',
        booking_date: new Date().toISOString()
      }
    })

    // Here you would typically:
    // 1. Send confirmation email to client
    // 2. Send notification to team
    // 3. Add to calendar system
    // For now, we'll just return success
    
    return NextResponse.json({ 
      message: 'Consultation booked successfully',
      appointment_id: appointment.object.id
    }, { status: 200 })
    
  } catch (error) {
    console.error('Error booking consultation:', error)
    return NextResponse.json(
      { error: 'Failed to book consultation' },
      { status: 500 }
    )
  }
}