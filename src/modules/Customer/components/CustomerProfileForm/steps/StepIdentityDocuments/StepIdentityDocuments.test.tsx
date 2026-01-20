import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StepIdentityDocuments from './index'
import StepTestWrapper from '@/test/StepTestWrapper'

const renderStepIdentityDocuments = () => {
    return render(
        <StepTestWrapper>
            <StepIdentityDocuments />
        </StepTestWrapper>
    )
}

describe('StepIdentityDocuments Integration Tests', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    describe('Form Rendering', () => {
        it('should render the form with text fields', () => {
            renderStepIdentityDocuments()

            expect(screen.getByLabelText(/Primary ID/i)).toBeInTheDocument()
            expect(screen.getByLabelText(/Secondary ID Number/i)).toBeInTheDocument()
        })

        it('should render the form with autocomplete field', () => {
            renderStepIdentityDocuments()

            expect(screen.getByLabelText(/Secondary ID Type/i)).toBeInTheDocument()
        })

        it('should render the subtitle', () => {
            renderStepIdentityDocuments()

            expect(screen.getByText(/Upload your document images and complete the required information/i)).toBeInTheDocument()
        })

        it('should render document uploaders', () => {
            renderStepIdentityDocuments()

            expect(screen.getByText('Front Side')).toBeInTheDocument()
            expect(screen.getByText('Back Side')).toBeInTheDocument()
            expect(screen.getByText('PDF File')).toBeInTheDocument()
        })

        it('should have a form with id onboarding-form', () => {
            renderStepIdentityDocuments()

            const form = document.getElementById('onboarding-form')
            expect(form).toBeInTheDocument()
        })
    })

    describe('Field Interaction', () => {
        it('should allow typing in primary ID field', async () => {
            renderStepIdentityDocuments()

            const primaryIdInput = screen.getByLabelText(/Primary ID/i)
            await userEvent.type(primaryIdInput, 'ABC123')

            expect(primaryIdInput).toHaveValue('ABC123')
        })

        it('should allow typing in secondary ID number field', async () => {
            renderStepIdentityDocuments()

            const secondaryIdInput = screen.getByLabelText(/Secondary ID Number/i)
            await userEvent.type(secondaryIdInput, 'DEF456')

            expect(secondaryIdInput).toHaveValue('DEF456')
        })

        it('should have continue button', () => {
            renderStepIdentityDocuments()

            expect(screen.getByTestId('continue-button')).toBeInTheDocument()
        })
    })

    describe('File Upload Interaction', () => {
        it('should have file inputs for document uploaders', () => {
            renderStepIdentityDocuments()

            const fileInputs = document.querySelectorAll('input[type="file"]')
            expect(fileInputs.length).toBeGreaterThanOrEqual(2)
        })

        it('should accept image files for front and back uploaders', () => {
            renderStepIdentityDocuments()

            const imageInputs = document.querySelectorAll('input[type="file"][accept*="image"]')
            expect(imageInputs.length).toBe(2)
        })

        it('should accept PDF files for PDF uploader', () => {
            renderStepIdentityDocuments()

            const pdfInput = document.querySelector('input[type="file"][accept="application/pdf"]')
            expect(pdfInput).toBeInTheDocument()
        })
    })

    describe('Conditional Rendering', () => {
        it('should show both image uploaders and PDF uploader initially', () => {
            renderStepIdentityDocuments()

            expect(screen.getByText('Front Side')).toBeInTheDocument()
            expect(screen.getByText('Back Side')).toBeInTheDocument()
            expect(screen.getByText('PDF File')).toBeInTheDocument()
        })
    })
})
