import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import { Page as PixPage, PixElement } from '@/lib/types';

interface PDFRendererProps {
    pages: PixPage[];
}

const styles = StyleSheet.create({
    page: {
        backgroundColor: '#ffffff',
        position: 'relative',
    },
});

export const PDFRenderer = ({ pages }: PDFRendererProps) => {
    return (
        <Document>
            {pages.map((page, pageIndex) => (
                <Page key={pageIndex} size="A4" style={styles.page}>
                    {page.elements.map((el) => {
                        const baseStyle: any = {
                            position: 'absolute',
                            top: el.y,
                            left: el.x,
                            width: el.width,
                            height: el.height,
                            transform: `rotate(${el.rotation || 0}deg)`,
                        };

                        if (el.type === 'text') {
                            return (
                                <Text
                                    key={el.id}
                                    style={{
                                        ...baseStyle,
                                        fontSize: el.fontSize || 12,
                                        fontFamily: 'Helvetica',
                                        color: el.color || '#000000',
                                        fontWeight: el.fontWeight || 'normal',
                                        fontStyle: el.fontStyle || 'normal',
                                        textDecoration: el.textDecoration || 'none',
                                        textAlign: el.textAlign || 'left',
                                    }}
                                >
                                    {el.content}
                                </Text>
                            );
                        }

                        if (el.type === 'box') {
                            const hasBorder = (el.borderWidth ?? 0) > 0;
                            const borderRadius = typeof el.borderRadius === 'number' ? el.borderRadius : 0;

                            return (
                                <View
                                    key={el.id}
                                    style={{
                                        ...baseStyle,
                                        backgroundColor: el.backgroundColor || 'transparent',
                                        ...(hasBorder ? {
                                            borderColor: el.borderColor || 'transparent',
                                            borderWidth: el.borderWidth ?? 0,
                                            borderStyle: 'solid',
                                        } : {}),
                                        borderTopLeftRadius: borderRadius,
                                        borderTopRightRadius: borderRadius,
                                        borderBottomRightRadius: borderRadius,
                                        borderBottomLeftRadius: borderRadius,
                                    }}
                                />
                            );
                        }

                        if (el.type === 'image') {
                            const borderRadius = typeof el.borderRadius === 'number' ? el.borderRadius : 0;

                            return (
                                <Image
                                    key={el.id}
                                    src={el.src}
                                    style={{
                                        ...baseStyle,
                                        opacity: el.opacity || 1,
                                        objectFit: el.objectFit as any || 'cover',
                                        borderTopLeftRadius: borderRadius,
                                        borderTopRightRadius: borderRadius,
                                        borderBottomRightRadius: borderRadius,
                                        borderBottomLeftRadius: borderRadius,
                                    }}
                                />
                            );
                        }

                        return null;
                    })}
                </Page>
            ))}
        </Document>
    );
};
