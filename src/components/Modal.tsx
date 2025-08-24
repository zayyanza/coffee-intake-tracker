import ReactDom from 'react-dom'

interface ModalProps {
    children: React.ReactNode
    handleCloseModal(): void
        
}


export default function Modal({children, handleCloseModal}: ModalProps) {
    return ReactDom.createPortal(
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={handleCloseModal}>
            <div className="bg-white rounded-lg shadow-lg relative w-full max-w-md" onClick={(e) => e.stopPropagation()} >
                <div>
                    {children}
                </div>
            </div>
            
        </div>,
        document.getElementById('portal')!
    )
}