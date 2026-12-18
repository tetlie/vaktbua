import { cache } from "react";
import { venueQuery } from "../queries/venue";
import { client } from "./client";

export const getVenue = cache(() => client.fetch(venueQuery));
