// ========================================
// ENQUIRY PAYLOAD
// ========================================

export interface EnquiryPayload {
  fullName: string
  email: string
  phone: string
  service: string
  location: string
  budget: string
  description: string
  privacyAccepted: boolean
}

// ========================================
// ENQUIRY RESPONSE
// ========================================

export interface EnquiryResponse {
  success: boolean
  mode: 'demo' | 'live'
  message: string
  enquiryId?: string
}

// ========================================
// ENVIRONMENT CONFIGURATION
// ========================================

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || ''

export const isEnquiryDemoMode =
  import.meta.env.VITE_ENQUIRY_MODE !== 'live'

// ========================================
// SUBMIT ENQUIRY
// ========================================

export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<EnquiryResponse> {

  // FRONTEND DEMONSTRATION MODE
  // No information is transmitted or stored.

  if (isEnquiryDemoMode) {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 900)
    })

    return {
      success: true,
      mode: 'demo',
      message:
        'Your enquiry draft has been prepared. This is a demonstration; your details have not been sent or stored.',
    }
  }

  // LIVE BACKEND MODE

  if (!API_BASE_URL) {
    throw new Error(
      'The enquiry service is not configured yet.'
    )
  }

  const response = await fetch(API_BASE_URL.replace(/\/+$/, '') + '/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error('Enquiry request failed')
  const data = await response.json()
  if (data.success !== true) {
    throw new Error(
      'Your enquiry could not be confirmed. Please try again.'
    )
  }

  return {
    success: true,
    mode: 'live',
    message:
      data.message ||
      'Thank you. Your enquiry has been received.',
    enquiryId: data.enquiryId,
  }
}
