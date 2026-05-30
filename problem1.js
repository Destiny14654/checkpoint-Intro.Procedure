ALGORITHM distinct_elements

        Scanner input = new Scanner(System.in);

        tab:[4,8,12,16,20,26,30];
        tab:[5,10,15,20,25,30,35];

        n1,n2 : INTEGER 
        sum : INTEGER

    //Read first Array 
    
PROCEDURE read_array(tab,n)

VAR
   i : INTEGER

   BEGIN

   FOR i FROM 0 TO n-1 STEP 1 DO 
         READ (tab[i])
   END_FOR
   END

   //PROCEDURE TO CALCULATE DISTINCT SUM
   
   PROCEDURE calculate_sum(tab1,tab2,n1,n2,sum)
   
   i,j : INTEGER
   found : BOOLEAN 

   //Compare first Array with seconde

   FOR i FROM 0 TO n1-1 STEP 1 DO

   found:= FALSE;

   FOR j FROM 0 TO n2-1 STEP 1 DO
   
   IF tab1[i] = tab2[j] THEN

   found : TRUE

    END_IF

      END_FOR

      IF found = FALSE THEN
         sum := sum + tab2[i]
      END_IF

   END_FOR


   //Compare second Array with seconde

   FOR i FROM 0 TO n2-1 STEP 1 DO

   found:= FALSE;

   FOR j FROM 0 TO n1-1 STEP 1 DO
   
   IF tab2[i] = tab1[j] THEN

   found =: TRUE

    END_IF

      END_FOR

      IF found = FALSE THEN
         sum := sum + tab1[i]
      END_IF

   END_FOR

      IF found = FALSE THEN
         sum := sum + tab2[i]
      END_IF

      BEGIN

   sum := 0


   // Read first array size

   Read(n1)


   // Fill first array

   read_array(tab1,n1)



   // Read second array size

   Read(n2)


   // Fill second array

   read_array(tab2,n2)



   // Calculate distinct elements sum

   calculate_sum(tab1,tab2,n1,n2,sum)



   // Display result

   Write(sum)

END



  
  





