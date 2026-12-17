'use client'
import { RiDownload2Fill } from 'react-icons/ri';
import { Button } from './ui/button'

export default function ButtonDownloadResume() {

    async function downloadPDF() {
        try {
            const response = await fetch('/assets/Curr%C3%ADculo.pdf');

            if (!response.ok) {
                throw new Error('Erro ao baixar o PDF');
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');

            a.href = url;
            a.download = 'Currículo.pdf';
            document.body.appendChild(a);
            a.click();
            a.remove();

            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Erro ao baixar o currículo:', error);
        }
    }

    return (
        <Button variant="secondary" onClick={downloadPDF} size="lg" className='flex gap-2 items-center font-semibold uppercase max-md:w-full'>
            <span className="bg-muted-foreground/10 rounded-full p-1">
                <RiDownload2Fill />
            </span>
            <span className='mt-0.5'>
                Currículo
            </span>
        </Button>
    )
}
