ALGORITHM_ORTHOGONAL 

VAR

v1 :[13.99,20,29,30]
v2 :[15,25,30,40]
n :=4


 n,i : INTEGER
   ps : REAL

   // PROCEDURE

   PROCEDURE dot_product(v1,v2,n,VAR ps)

   VAR
   i : INTEGER

   BEGIN

   ps:= 0

   FOR i FROM 0 TO n-1 STEP 1 DO

    ps := ps + (v1[i] * v2[i])

 END_FOR 

 END

    //Main ALGORITHM

    BEGIN

      // Read first vector

      Read(n)

     FOR i FROM 0 TO n-1 STEP 1 DO

      Read(v1[i])

       // Read second vector

   FOR i FROM 0 TO n-1 STEP 1 DO

      Read(v2[i])

   END_FOR

    // procedure

   dot_product(v1,v2,n,ps)


   // ORTHOGONAL process

   IF ps = 0 THEN

      Write("Orthogonal vectors")

   ELSE

      Write("Not orthogonal")

   END_IF

END