import { forwardRef, type HTMLAttributes, type ReactElement, type CSSProperties, Children, cloneElement, isValidElement, useRef, useEffect } from 'react'
import { List, useListRef, type RowComponentProps } from 'react-window'

const LISTBOX_PADDING = 8
const DEFAULT_ITEM_SIZE = 42

interface VirtualizedListboxProps extends HTMLAttributes<HTMLElement> {
    itemSize?: number
}

interface RowData {
    items: ReactElement[]
    setRowRef: (index: number, el: HTMLElement | null) => void
}

const Row = ({ index, style, items, setRowRef }: RowComponentProps<RowData>) => {
    const item = items[index]

    if (!item || !isValidElement(item)) {
        return null
    }

    const inlineStyle: CSSProperties = {
        ...style,
        top: typeof style.top === 'number' ? style.top + LISTBOX_PADDING : LISTBOX_PADDING,
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { ownerState, style: itemStyle, ...itemProps } = (item.props || {}) as { ownerState?: unknown; style?: CSSProperties;[key: string]: unknown }

    return cloneElement(item, {
        ...itemProps,
        style: { ...itemStyle, ...inlineStyle },
        ref: (el: HTMLElement | null) => setRowRef(index, el),
    } as Record<string, unknown>)
}

const VirtualizedListbox = forwardRef<HTMLUListElement, VirtualizedListboxProps>(
    function VirtualizedListbox(props, ref) {
        const { children, itemSize = DEFAULT_ITEM_SIZE, ...other } = props

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { ownerState, ...restOther } = other as { ownerState?: unknown;[key: string]: unknown }

        const itemData = Children.toArray(children).filter(isValidElement) as ReactElement[]
        const itemCount = itemData.length

        const listRef = useListRef(null)
        const rowRefs = useRef<Map<number, HTMLElement>>(new Map())

        const setRowRef = (index: number, el: HTMLElement | null) => {
            if (el) {
                rowRefs.current.set(index, el)
            } else {
                rowRefs.current.delete(index)
            }
        }

        const getHeight = () => {
            if (itemCount > 8) {
                return 8 * itemSize
            }
            return Math.max(itemCount * itemSize, itemSize)
        }

        useEffect(() => {
            const handleScroll = () => {
                const focusedOption = document.querySelector('[data-focus="true"]') as HTMLElement
                if (focusedOption && listRef.current) {
                    const optionIndex = itemData.findIndex((item) => {
                        const itemKey = (item.props as { 'data-option-index'?: number })['data-option-index']
                        const focusedKey = parseInt(focusedOption.getAttribute('data-option-index') || '-1', 10)
                        return itemKey === focusedKey
                    })

                    if (optionIndex >= 0) {
                        listRef.current.scrollToRow({ index: optionIndex, align: 'smart' })
                    }
                }
            }

            const observer = new MutationObserver(handleScroll)
            const listElement = (ref as React.RefObject<HTMLUListElement>)?.current

            if (listElement) {
                observer.observe(listElement, {
                    attributes: true,
                    subtree: true,
                    attributeFilter: ['data-focus', 'aria-selected']
                })
            }

            return () => observer.disconnect()
        }, [itemData, listRef, ref])

        return (
            <ul
                ref={ref}
                role="listbox"
                {...restOther as HTMLAttributes<HTMLUListElement>}
                style={{
                    ...(restOther.style as CSSProperties),
                    padding: 0,
                    margin: 0,
                    listStyle: 'none',
                    position: 'relative',
                    height: getHeight() + 2 * LISTBOX_PADDING,
                    overflow: 'auto',
                }}
            >
                <List<RowData>
                    listRef={listRef}
                    rowComponent={Row}
                    rowProps={{ items: itemData, setRowRef }}
                    rowCount={itemCount}
                    rowHeight={itemSize}
                    overscanCount={5}
                    style={{
                        height: getHeight() + 2 * LISTBOX_PADDING,
                        width: '100%',
                    }}
                />
            </ul>
        )
    }
)

export default VirtualizedListbox
export { DEFAULT_ITEM_SIZE }
