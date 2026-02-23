for (int i= 0; i<M; i+3)
    sum1= sum1 +x[i] + y[i]
    sum2= sum2 +x[i+1] + y[i+1]
    sum3= sum3 +x[i+2] + y[i+2]
    sum1=sum1+sum2+sum3


    a[1]=a[0]
    a[2]=a[1]


    a[0]=a[1]
    a[1]=a[2]

    ej7:(Este es mejor proque recorre por filas )
    for (f=0; f<m;f++)
    for (c=0 ; c<m; c+4)
        a[f][c]= a[f][c] + b[f][c]
        a[f][c+1]= a[f][c+1] + b[f][c+1]
        a[f][c+2]= a[f][c+2] + b[f][c+2]
        a[f][c+3]= a[f][c+3] + b[f][c+3]

    (Este es por columnas )
    for (f=0; f<m;f+4)
        a[f][c]= a[f][c] + b[f][c]
        a[f+1][c]= a[f+1][c] + b[f+1][c]
        a[f+2][c]= a[f+2][c] + b[f+2][c]
        a[f+3][c]= a[f+3][c] + b[f+3][c]
    for (c=0 ; c<m; c++)
       