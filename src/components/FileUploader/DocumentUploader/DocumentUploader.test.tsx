import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DocumentUploader from './index'

const createMockFile = (name: string, size: number, type: string): File => {
    const file = new File([''], name, { type })
    Object.defineProperty(file, 'size', { value: size })
    return file
}

describe('DocumentUploader', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    describe('Rendering', () => {
        it('should render with default label', () => {
            render(<DocumentUploader />)
            expect(screen.getByText('Upload Document')).toBeInTheDocument()
        })

        it('should render with custom label', () => {
            render(<DocumentUploader label="Front Side" />)
            expect(screen.getByText('Front Side')).toBeInTheDocument()
        })

        it('should render QR code by default', () => {
            render(<DocumentUploader />)
            const svg = document.querySelector('svg')
            expect(svg).toBeInTheDocument()
        })

        it('should not render QR code when showQR is false', () => {
            render(<DocumentUploader showQR={false} />)
            const qrSvg = document.querySelector('svg[data-testid="qr-code"]')
            expect(qrSvg).not.toBeInTheDocument()
        })

        it('should render description text', () => {
            render(<DocumentUploader description="Custom description" />)
            expect(screen.getByText('Custom description')).toBeInTheDocument()
        })

        it('should render helper text when provided', () => {
            render(<DocumentUploader helperText="Max 20MB" />)
            expect(screen.getByText('Max 20MB')).toBeInTheDocument()
        })

        it('should show error state when error prop is true', () => {
            render(<DocumentUploader error helperText="File required" />)
            expect(screen.getByText('File required')).toBeInTheDocument()
        })
    })

    describe('File Input', () => {
        it('should have hidden file input', () => {
            render(<DocumentUploader />)
            const input = document.querySelector('input[type="file"]')
            expect(input).toBeInTheDocument()
            expect(input).toHaveStyle({ display: 'none' })
        })

        it('should accept correct file types by default', () => {
            render(<DocumentUploader />)
            const input = document.querySelector('input[type="file"]')
            expect(input).toHaveAttribute('accept', 'image/png,image/jpeg,image/jpg')
        })

        it('should accept custom file types', () => {
            render(<DocumentUploader accept={['application/pdf']} />)
            const input = document.querySelector('input[type="file"]')
            expect(input).toHaveAttribute('accept', 'application/pdf')
        })
    })

    describe('Click Interaction', () => {
        it('should trigger file input click when container is clicked', async () => {
            render(<DocumentUploader />)
            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const clickSpy = vi.spyOn(input, 'click')

            const container = screen.getByText(/Click and select/i).closest('div')?.parentElement
            if (container) {
                await userEvent.click(container)
            }

            expect(clickSpy).toHaveBeenCalled()
        })

        it('should not trigger file input when disabled', async () => {
            render(<DocumentUploader disabled />)
            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            expect(input).toBeDisabled()
        })
    })

    describe('File Selection', () => {
        it('should call onChange when valid file is selected', async () => {
            const onChange = vi.fn()
            render(<DocumentUploader onChange={onChange} />)

            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const file = createMockFile('test.png', 1024, 'image/png')

            Object.defineProperty(input, 'files', {
                value: [file],
                writable: false,
            })

            fireEvent.change(input)

            await waitFor(() => {
                expect(onChange).toHaveBeenCalled()
            })
        })

        it('should call onError when file type is invalid', async () => {
            const onError = vi.fn()
            render(<DocumentUploader onError={onError} accept={['image/png']} />)

            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const file = createMockFile('test.pdf', 1024, 'application/pdf')

            Object.defineProperty(input, 'files', {
                value: [file],
                writable: false,
            })

            fireEvent.change(input)

            await waitFor(() => {
                expect(onError).toHaveBeenCalledWith(expect.stringContaining('File type not allowed'))
            })
        })

        it('should call onError when file size exceeds limit', async () => {
            const onError = vi.fn()
            const maxSizeKB = 100
            render(<DocumentUploader onError={onError} maxSizeKB={maxSizeKB} />)

            const input = document.querySelector('input[type="file"]') as HTMLInputElement
            const file = createMockFile('test.png', 200 * 1024, 'image/png')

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

    describe('Disabled State', () => {
        it('should have disabled cursor when disabled', () => {
            render(<DocumentUploader disabled />)
            const container = screen.getByText(/Click and select/i).closest('div')?.parentElement
            expect(container).toHaveStyle({ cursor: 'not-allowed' })
        })
    })
})
