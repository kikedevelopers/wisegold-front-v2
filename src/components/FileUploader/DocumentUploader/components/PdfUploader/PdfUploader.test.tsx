import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PdfUploader from './index'

const createMockFile = (name: string, size: number, type: string): File => {
    const file = new File([''], name, { type })
    Object.defineProperty(file, 'size', { value: size })
    return file
}

describe('PdfUploader', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    describe('Rendering', () => {
        it('should render with default label', () => {
            render(<PdfUploader />)
            expect(screen.getByText('PDF File')).toBeInTheDocument()
        })

        it('should render with custom label', () => {
            render(<PdfUploader label="Upload Contract" />)
            expect(screen.getByText('Upload Contract')).toBeInTheDocument()
        })

        it('should render upload icon and description', () => {
            render(<PdfUploader />)
            expect(screen.getByText('Click and select a PDF file')).toBeInTheDocument()
        })

        it('should render with custom description', () => {
            render(<PdfUploader description="Upload your document" />)
            expect(screen.getByText('Upload your document')).toBeInTheDocument()
        })

        it('should render helper text when provided', () => {
            render(<PdfUploader helperText="Max 12MB" />)
            expect(screen.getByText('Max 12MB')).toBeInTheDocument()
        })

        it('should show error state when error prop is true', () => {
            render(<PdfUploader error helperText="File required" />)
            expect(screen.getByText('File required')).toBeInTheDocument()
        })
    })

    describe('File Input', () => {
        it('should have hidden file input', () => {
            render(<PdfUploader />)
            const input = document.querySelector('input[type="file"]')
            expect(input).toBeInTheDocument()
            expect(input).toHaveStyle({ display: 'none' })
        })

        it('should accept PDF files by default', () => {
            render(<PdfUploader />)
            const input = document.querySelector('input[type="file"]')
            expect(input).toHaveAttribute('accept', 'application/pdf')
        })
    })

    describe('Click Interaction', () => {
        it('should trigger file input click when container is clicked', async () => {
            render(<PdfUploader />)
            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const clickSpy = vi.spyOn(input, 'click')

            const container = screen.getByText(/Click and select/i).closest('div')?.parentElement
            if (container) {
                await userEvent.click(container)
            }

            expect(clickSpy).toHaveBeenCalled()
        })

        it('should not trigger file input when disabled', async () => {
            render(<PdfUploader disabled />)
            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            expect(input).toBeDisabled()
        })
    })

    describe('File Selection', () => {
        it('should call onChange when valid PDF file is selected', async () => {
            const onChange = vi.fn()
            render(<PdfUploader onChange={onChange} />)

            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const file = createMockFile('document.pdf', 1024, 'application/pdf')

            Object.defineProperty(input, 'files', {
                value: [file],
                writable: false,
            })

            fireEvent.change(input)

            await waitFor(() => {
                expect(onChange).toHaveBeenCalled()
            })
        })

        it('should call onError when file type is not PDF', async () => {
            const onError = vi.fn()
            render(<PdfUploader onError={onError} />)

            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const file = createMockFile('image.png', 1024, 'image/png')

            Object.defineProperty(input, 'files', {
                value: [file],
                writable: false,
            })

            fireEvent.change(input)

            await waitFor(() => {
                expect(onError).toHaveBeenCalledWith(expect.stringContaining('File type not allowed'))
            })
        })

        it('should call onError when file size exceeds 12MB limit', async () => {
            const onError = vi.fn()
            render(<PdfUploader onError={onError} />)

            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const file = createMockFile('large.pdf', 15 * 1024 * 1024, 'application/pdf')

            Object.defineProperty(input, 'files', {
                value: [file],
                writable: false,
            })

            fireEvent.change(input)

            await waitFor(() => {
                expect(onError).toHaveBeenCalledWith(expect.stringContaining('File size exceeds'))
            })
        })
    })

    describe('Square Shape', () => {
        it('should have square dimensions by default (230x230)', () => {
            render(<PdfUploader />)
            const container = screen.getByText(/Click and select/i).closest('div')?.parentElement
            expect(container).toHaveStyle({ width: '230px', height: '230px' })
        })

        it('should accept custom size prop', () => {
            render(<PdfUploader size={200} />)
            const container = screen.getByText(/Click and select/i).closest('div')?.parentElement
            expect(container).toHaveStyle({ width: '200px', height: '200px' })
        })
    })

    describe('Disabled State', () => {
        it('should have disabled cursor when disabled', () => {
            render(<PdfUploader disabled />)
            const container = screen.getByText(/Click and select/i).closest('div')?.parentElement
            expect(container).toHaveStyle({ cursor: 'not-allowed' })
        })
    })
})
