namespace tankapp;

entity Tanks {
  key TANK_ID          : String(20);
      LATITUDE         : Decimal(10,6);
      LONGITUDE        : Decimal(10,6);
      INSPECTIONDATE   : Date;
      SIZE             : String(50);
      MEASURETECHNIQUE : String(50);
      MAX_CAPACITY     : Integer;
      UOM              : String(10);
}